#include <iostream>
#include <vector>
#include <string>
#include <chrono>
#include <iomanip>

using namespace std;
using namespace chrono;

/* ===============================
   LINEAR SEARCH ITERATIF
   Kompleksitas: O(n)
================================ */
int linearSearchIterative(const vector<string>& data, const string& target) {
    for (int i = 0; i < data.size(); i++) {
        if (data[i] == target)
            return i;
    }
    return -1;
}

/* ===============================
   LINEAR SEARCH REKURSIF
   Kompleksitas: O(n)
================================ */
int linearSearchRecursive(const vector<string>& data, const string& target, int index) {
    if (index >= data.size())
        return -1;
    if (data[index] == target)
        return index;
    return linearSearchRecursive(data, target, index + 1);
}

/* ===============================
   GENERATE DATA FILM
================================ */
vector<string> generateFilmData(int n) {
    vector<string> films;
    for (int i = 0; i < n; i++) {
        films.push_back("Film_" + to_string(i));
    }
    return films;
}

int main() {
    int n;
    string target;

    cout << "Masukkan ukuran data (10 / 100 / 1000 / 10000): ";
    cin >> n;

    cout << "Masukkan judul film (contoh: Film_500): ";
    cin.ignore();
    getline(cin, target);

    vector<string> films = generateFilmData(n);

    // ================= ITERATIF =================
    auto startIter = high_resolution_clock::now();
    int indexIter = linearSearchIterative(films, target);
    auto endIter = high_resolution_clock::now();

    auto timeIter = duration_cast<microseconds>(endIter - startIter).count();

    // ================= REKURSIF =================
    auto startRec = high_resolution_clock::now();
    int indexRec = linearSearchRecursive(films, target, 0);
    auto endRec = high_resolution_clock::now();

    auto timeRec = duration_cast<microseconds>(endRec - startRec).count();

    // ================= OUTPUT =================
    cout << "\n===== HASIL PENCARIAN =====\n";

    cout << left << setw(15) << "Algoritma"
         << setw(15) << "Index"
         << setw(20) << "Waktu (microseconds)" << endl;

    cout << "---------------------------------------------\n";

    cout << left << setw(15) << "Iteratif"
         << setw(15) << indexIter
         << setw(20) << timeIter << endl;

    cout << left << setw(15) << "Rekursif"
         << setw(15) << indexRec
         << setw(20) << timeRec << endl;

    return 0;
}